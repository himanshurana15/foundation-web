package com.jss.jiffy_foundation.dao.repository;

import com.jss.jiffy_foundation.dao.entities.TblCorporate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CorporateRepository extends JpaRepository<TblCorporate, Integer> {
}
