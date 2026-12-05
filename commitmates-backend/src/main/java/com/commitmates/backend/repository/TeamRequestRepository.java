package com.commitmates.backend.repository;

import com.commitmates.backend.entity.TeamRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TeamRequestRepository extends JpaRepository<TeamRequest, Long> {
    List<TeamRequest> findByReceiverId(Long receiverId);
    List<TeamRequest> findBySenderId(Long senderId);
    List<TeamRequest> findByProjectId(Long projectId);
    long countByProjectIdAndStatus(Long projectId, String status);
}
