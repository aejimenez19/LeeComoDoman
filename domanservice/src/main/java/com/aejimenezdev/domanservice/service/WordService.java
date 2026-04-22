package com.aejimenezdev.domanservice.service;

import com.aejimenezdev.domanservice.dto.WordRequest;
import com.aejimenezdev.domanservice.model.Word;
import com.aejimenezdev.domanservice.repository.WordRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WordService {

    private final WordRepository wordRepository;

    public WordService(WordRepository wordRepository) {
        this.wordRepository = wordRepository;
    }

    public List<Word> findAll() {
        return wordRepository.findAll();
    }

    public List<Word> findSelected() {
        return wordRepository.findBySelectedTrue();
    }

    public Word findById(Long id) {
        return wordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Word not found with id: " + id));
    }

    public Word create(WordRequest request) {
        Word word = new Word();
        word.setText(request.getText());
        word.setSelected(request.getSelected() != null ? request.getSelected() : false);
        return wordRepository.save(word);
    }

    public Word update(Long id, WordRequest request) {
        Word word = findById(id);
        if (request.getText() != null) {
            word.setText(request.getText());
        }
        if (request.getSelected() != null) {
            word.setSelected(request.getSelected());
        }
        return wordRepository.save(word);
    }

    public Word updateSelection(Long id, Boolean selected) {
        Word word = findById(id);
        word.setSelected(selected);
        return wordRepository.save(word);
    }

    public void delete(Long id) {
        Word word = findById(id);
        wordRepository.delete(word);
    }
}