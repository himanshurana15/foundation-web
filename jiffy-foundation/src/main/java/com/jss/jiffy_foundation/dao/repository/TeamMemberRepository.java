package com.jss.jiffy_foundation.dao.repository;

import com.jss.jiffy_foundation.dao.entities.TblTeamMember;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TeamMemberRepository extends JpaRepository<TblTeamMember, Integer> {
}
