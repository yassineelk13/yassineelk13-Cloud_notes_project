package com.cloudnotes.cloudnotes_backend.repository;


import com.cloudnotes.cloudnotes_backend.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NoteRepository extends JpaRepository<Note, Long> {

    List<Note> findByUserId(Long userId);

    // Pour les favoris et archives
    List<Note> findByUserIdAndIsFavorite(Long userId, Boolean isFavorite);

    List<Note> findByUserIdAndIsArchived(Long userId, Boolean isArchived);

    @Query("SELECT n FROM Note n WHERE n.user.id = :userId " +
            "AND (LOWER(n.title) LIKE LOWER(CONCAT('%', :query, '%')) " +
            "OR LOWER(n.content) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Note> searchNotes(@Param("userId") Long userId, @Param("query") String query);
}
