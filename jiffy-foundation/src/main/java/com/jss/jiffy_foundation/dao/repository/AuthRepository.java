package com.jss.jiffy_foundation.dao.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.jss.jiffy_foundation.dao.entities.TblAuth;

@Repository
public interface AuthRepository extends JpaRepository<TblAuth, Integer> {
    
    // Custom query example: find by email
    TblAuth findByEmail(String email);
}
