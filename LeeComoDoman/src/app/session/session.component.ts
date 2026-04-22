import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WordService } from '../services/word.service';
import { Word } from '../models/word.model';

type SessionState = 'init' | 'playing' | 'finished';

@Component({
  selector: 'app-session',
  imports: [CommonModule],
  templateUrl: './session.component.html',
  styleUrl: './session.component.css'
})
export class SessionComponent {
  private wordService = inject(WordService);
  private spanishVoice: SpeechSynthesisVoice | null = null;

  private allWords = signal<Word[]>([]);
  currentIndex = signal(0);
  currentRepetition = signal(1);
  state = signal<SessionState>('init');
  loading = signal(false);

  constructor() {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      this.spanishVoice =
        voices.find(v => v.lang.startsWith('es-CO')) ||
        voices.find(v => v.lang.startsWith('es')) ||
        null;
    };

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    loadVoices();
  }

  selectedWords = computed(() => this.allWords().filter(w => w.selected));

  canStart = computed(() => this.selectedWords().length > 0);

  currentWord = computed(() => {
    const words = this.selectedWords();
    if (words.length === 0) return '';
    return words[this.currentIndex() % words.length].text;
  });

  ngOnInit() {
    this.loadWords();
  }

  loadWords() {
    this.loading.set(true);
    this.wordService.getAll().subscribe({
      next: (words) => {
        this.allWords.set(words);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  startSession() {
    if (!this.canStart()) return;

    this.state.set('playing');
    this.currentIndex.set(0);
    this.currentRepetition.set(1);
    this.playWord();
  }

  private playWord() {
    const words = this.selectedWords();
    if (words.length === 0) {
      this.endSession();
      return;
    }

    this.speak(this.currentWord(), () => {
      this.nextWord();
    });
  }

  private speak(text: string, onComplete: () => void) {
    const utterance = new SpeechSynthesisUtterance(text);

    if (this.spanishVoice) {
      utterance.voice = this.spanishVoice;
    }

    utterance.rate = 1;

    let audioFinished = false;
    const startTime = Date.now();

    utterance.onend = () => {
      audioFinished = true;
      const elapsed = Date.now() - startTime;
      const minWait = 2000;
      const waitTime = Math.max(minWait - elapsed, 0);
      
      setTimeout(() => {
        onComplete();
      }, waitTime);
    };

    window.speechSynthesis.speak(utterance);

    setTimeout(() => {
      if (!audioFinished) {
        onComplete();
      }
    }, 3000);
  }

  private nextWord() {
    const words = this.selectedWords();
    const nextIndex = this.currentIndex() + 1;

    if (nextIndex >= words.length) {
      const rep = this.currentRepetition();
      if (rep >= 3) {
        this.endSession();
        return;
      }
      this.currentRepetition.set(rep + 1);
    }

    this.currentIndex.set(nextIndex % words.length);
    this.playWord();
  }

  private endSession() {
    this.state.set('finished');
  }

  goToWords() {
    this.state.set('init');
    this.currentIndex.set(0);
    this.currentRepetition.set(1);
    this.loadWords();
  }
}