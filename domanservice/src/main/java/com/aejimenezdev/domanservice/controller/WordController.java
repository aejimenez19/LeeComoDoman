package com.aejimenezdev.domanservice.controller;

import com.aejimenezdev.domanservice.dto.WordRequest;
import com.aejimenezdev.domanservice.dto.WordResponse;
import com.aejimenezdev.domanservice.model.Word;
import com.aejimenezdev.domanservice.service.WordService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/words")
public class WordController {

    private final WordService wordService;

    public WordController(WordService wordService) {
        this.wordService = wordService;
    }

    @GetMapping
    public ResponseEntity<List<WordResponse>> getAllWords() {
        List<WordResponse> words = wordService.findAll().stream()
                .map(this::toResponse)
                .toList();
        return ResponseEntity.ok(words);
    }

    @GetMapping("/selected")
    public ResponseEntity<List<WordResponse>> getSelectedWords() {
        List<WordResponse> words = wordService.findSelected().stream()
                .map(this::toResponse)
                .toList();
        return ResponseEntity.ok(words);
    }

    @GetMapping("/{id}")
    public ResponseEntity<WordResponse> getWordById(@PathVariable Long id) {
        Word word = wordService.findById(id);
        return ResponseEntity.ok(toResponse(word));
    }

    @PostMapping
    public ResponseEntity<WordResponse> createWord(@RequestBody WordRequest request) {
        Word word = wordService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(toResponse(word));
    }

    @PutMapping("/{id}")
    public ResponseEntity<WordResponse> updateWord(@PathVariable Long id, @RequestBody WordRequest request) {
        Word word = wordService.update(id, request);
        return ResponseEntity.ok(toResponse(word));
    }

    @PutMapping("/{id}/select")
    public ResponseEntity<WordResponse> updateSelection(@PathVariable Long id, @RequestParam Boolean selected) {
        Word word = wordService.updateSelection(id, selected);
        return ResponseEntity.ok(toResponse(word));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWord(@PathVariable Long id) {
        wordService.delete(id);
        return ResponseEntity.noContent().build();
    }

    private WordResponse toResponse(Word word) {
        return new WordResponse(word.getId(), word.getText(), word.getSelected());
    }
}