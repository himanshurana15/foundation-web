package com.jss.jiffy_foundation.dao.repository;


import com.jss.jiffy_foundation.dao.entities.TblVolunteer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VolunteerRepository extends JpaRepository<TblVolunteer, Integer> {
}
