import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WordService } from '../services/word.service';
import { Word } from '../models/word.model';

@Component({
  selector: 'app-words',
  imports: [CommonModule, FormsModule],
  templateUrl: './words.component.html',
  styleUrl: './words.component.css'
})
export class WordsComponent {
  private wordService = inject(WordService);
  
  words = signal<Word[]>([]);
  newWordText = signal('');
  newWordSelected = signal(false);
  loading = signal(false);
  
  editingId = signal<number | null>(null);
  editingText = signal('');

  selectedWords = computed(() => this.words().filter(w => w.selected));
  unselectedWords = computed(() => this.words().filter(w => !w.selected));

  ngOnInit() {
    this.loadWords();
  }

  loadWords() {
    this.loading.set(true);
    this.wordService.getAll().subscribe({
      next: (words) => {
        this.words.set(words);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  addWord() {
    const text = this.newWordText().trim();
    if (!text) return;

    this.wordService.create(text, this.newWordSelected()).subscribe({
      next: () => {
        this.newWordText.set('');
        this.newWordSelected.set(false);
        this.loadWords();
      }
    });
  }

  deleteWord(id: number) {
    this.wordService.delete(id).subscribe({
      next: () => this.loadWords()
    });
  }

  toggleSelection(word: Word) {
    if (!word.id) return;
    this.wordService.updateSelection(word.id, !word.selected).subscribe({
      next: () => this.loadWords()
    });
  }

  startEdit(word: Word) {
    if (!word.id) return;
    this.editingId.set(word.id);
    this.editingText.set(word.text);
  }

  saveEdit(word: Word) {
    if (!word.id) return;
    const text = this.editingText().trim();
    if (!text) return;

    this.wordService.update(word.id, text, word.selected).subscribe({
      next: () => {
        this.editingId.set(null);
        this.editingText.set('');
        this.loadWords();
      }
    });
  }

  cancelEdit() {
    this.editingId.set(null);
    this.editingText.set('');
  }
}