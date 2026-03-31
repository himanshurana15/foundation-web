package com.jss.jiffy_foundation.dao.repository;

import com.jss.jiffy_foundation.dao.entities.TblEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EventRepository extends JpaRepository<TblEvent, Integer> {
   
}

