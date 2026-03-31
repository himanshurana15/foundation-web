package com.jss.jiffy_foundation.dao.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jss.jiffy_foundation.dao.entities.TblContact;

@Repository
public interface ContactRepository extends JpaRepository<TblContact, Integer>{

}
