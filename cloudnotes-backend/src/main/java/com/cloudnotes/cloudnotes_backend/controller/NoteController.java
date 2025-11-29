package com.cloudnotes.cloudnotes_backend.controller;



import com.cloudnotes.cloudnotes_backend.dto.NoteRequest;
import com.cloudnotes.cloudnotes_backend.entity.Note;
import com.cloudnotes.cloudnotes_backend.entity.User;
import com.cloudnotes.cloudnotes_backend.repository.NoteRepository;
import com.cloudnotes.cloudnotes_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class NoteController {

    private final NoteRepository noteRepository;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Note>> getAllNotes(@RequestParam(required = false) Long userId) {
        Long actualUserId = (userId != null) ? userId : 1L;
        List<Note> notes = noteRepository.findByUserId(actualUserId);
        return ResponseEntity.ok(notes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getNoteById(@PathVariable Long id) {
        Note note = noteRepository.findById(id)
                .orElse(null);

        if (note == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(note);
    }

    @PostMapping
    public ResponseEntity<?> createNote(@RequestBody NoteRequest request,
                                        @RequestParam(required = false) Long userId) {
        try {
            Long actualUserId = (userId != null) ? userId : 1L;

            User user = userRepository.findById(actualUserId)
                    .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

            Note note = new Note();
            note.setTitle(request.getTitle());
            note.setContent(request.getContent());
            note.setTags(request.getTags());
            note.setUser(user);
            note.setIsFavorite(false);
            note.setIsArchived(false);

            Note savedNote = noteRepository.save(note);
            return ResponseEntity.ok(savedNote);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateNote(@PathVariable Long id,
                                        @RequestBody NoteRequest request) {
        Note note = noteRepository.findById(id)
                .orElse(null);

        if (note == null) {
            return ResponseEntity.notFound().build();
        }

        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setTags(request.getTags());

        Note updatedNote = noteRepository.save(note);
        return ResponseEntity.ok(updatedNote);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteNote(@PathVariable Long id) {
        if (!noteRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        noteRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Note supprimée avec succès"));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Note>> searchNotes(@RequestParam String q,
                                                  @RequestParam(required = false) Long userId) {
        Long actualUserId = (userId != null) ? userId : 1L;
        List<Note> notes = noteRepository.searchNotes(actualUserId, q);
        return ResponseEntity.ok(notes);
    }

    // Marquer/démarquer comme favorite
    @PatchMapping("/{id}/favorite")
    public ResponseEntity<?> toggleFavorite(@PathVariable Long id) {
        try {
            System.out.println("=== TOGGLE FAVORITE ===");
            System.out.println("Note ID: " + id);

            Note note = noteRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Note non trouvée"));

            System.out.println("Favori actuel: " + note.getIsFavorite());

            note.setIsFavorite(!note.getIsFavorite());
            Note savedNote = noteRepository.save(note);

            System.out.println("Nouveau favori: " + savedNote.getIsFavorite());

            return ResponseEntity.ok(savedNote);
        } catch (Exception e) {
            System.out.println("ERREUR FAVORI: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // Marquer/démarquer comme archivée
    @PatchMapping("/{id}/archive")
    public ResponseEntity<?> toggleArchive(@PathVariable Long id) {
        try {
            System.out.println("=== TOGGLE ARCHIVE ===");
            System.out.println("Note ID: " + id);

            Note note = noteRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Note non trouvée"));

            System.out.println("Archive actuel: " + note.getIsArchived());

            note.setIsArchived(!note.getIsArchived());
            Note savedNote = noteRepository.save(note);

            System.out.println("Nouveau archive: " + savedNote.getIsArchived());

            return ResponseEntity.ok(savedNote);
        } catch (Exception e) {
            System.out.println("ERREUR ARCHIVE: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }


    // Récupérer uniquement les notes favorites
    @GetMapping("/favorites")
    public ResponseEntity<List<Note>> getFavoriteNotes(@RequestParam(required = false) Long userId) {
        Long actualUserId = (userId != null) ? userId : 1L;
        List<Note> notes = noteRepository.findByUserIdAndIsFavorite(actualUserId, true);
        return ResponseEntity.ok(notes);
    }

    // Récupérer uniquement les notes archivées
    @GetMapping("/archived")
    public ResponseEntity<List<Note>> getArchivedNotes(@RequestParam(required = false) Long userId) {
        Long actualUserId = (userId != null) ? userId : 1L;
        List<Note> notes = noteRepository.findByUserIdAndIsArchived(actualUserId, true);
        return ResponseEntity.ok(notes);
    }
}
