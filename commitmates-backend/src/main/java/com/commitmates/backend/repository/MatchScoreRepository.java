package com.commitmates.backend.repository;

import com.commitmates.backend.entity.MatchScore;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MatchScoreRepository extends JpaRepository<MatchScore, Long> {
    List<MatchScore> findByUser1IdOrderByCompatibilityPercentageDesc(Long user1Id);
    Optional<MatchScore> findByUser1IdAndUser2Id(Long user1Id, Long user2Id);
}
