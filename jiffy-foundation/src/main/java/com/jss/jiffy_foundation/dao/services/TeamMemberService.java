package com.jss.jiffy_foundation.dao.services;

import com.jss.jiffy_foundation.dao.entities.TblTeamMember;
import com.jss.jiffy_foundation.dao.repository.TeamMemberRepository;
import com.jss.jiffy_foundation.dto.TeamMemberDTO;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Date;
import java.util.List;

@Service
public class TeamMemberService {

	@Autowired
	private TeamMemberRepository repository;

	private final String uploadDir = "uploads"; // Aapka uploads folder

	private String capitalizeFirstLetter(String value) {
		if (value == null || value.isEmpty()) {
			return value;
		}
		return value.substring(0, 1).toUpperCase() + value.substring(1).toLowerCase();
	}

	public TblTeamMember createMember(TeamMemberDTO dto) throws IOException {
		TblTeamMember member = new TblTeamMember();
		member.setFullName(capitalizeFirstLetter(dto.getFullName()));
		member.setDesignation(dto.getDesignation());
		member.setEmail(dto.getEmail());
		member.setPhoneNumber(dto.getPhoneNumber());
		member.setAddress(dto.getAddress());
		member.setAge(dto.getAge());
		member.setGender(dto.getGender());
		member.setQualification(dto.getQualification());
		member.setExperienceDetails(dto.getExperienceDetails());
		member.setJoiningDate(dto.getJoiningDate());
		member.setStatus(TblTeamMember.Status.Active); // Default status
		member.setCreationDate(new Date());
		member.setUpdatedDate(new Date());

		MultipartFile imageFile = dto.getImageFile();
		if (imageFile != null && !imageFile.isEmpty()) {
			String imageFileName = System.currentTimeMillis() + "_" + imageFile.getOriginalFilename();
			Path imagePath = Paths.get(uploadDir, imageFileName);
			Files.createDirectories(imagePath.getParent());
			Files.copy(imageFile.getInputStream(), imagePath, StandardCopyOption.REPLACE_EXISTING);
			member.setImagePath(imageFileName);
		}

		return repository.save(member);
	}

	public TblTeamMember updateMember(Integer memberId, TeamMemberDTO dto) throws IOException {
		TblTeamMember member = repository.findById(memberId)
				.orElseThrow(() -> new EntityNotFoundException("Team Member not found with id " + memberId));
		member.setFullName(capitalizeFirstLetter(dto.getFullName()));
		member.setDesignation(dto.getDesignation());
		member.setEmail(dto.getEmail());
		member.setPhoneNumber(dto.getPhoneNumber());
		member.setAddress(dto.getAddress());
		member.setAge(dto.getAge());
		member.setGender(dto.getGender());
		member.setQualification(dto.getQualification());
		member.setExperienceDetails(dto.getExperienceDetails());
		member.setJoiningDate(dto.getJoiningDate());
		member.setUpdatedDate(new Date());
		MultipartFile imageFile = dto.getImageFile();
		if (imageFile != null && !imageFile.isEmpty()) {
			String imageFileName = System.currentTimeMillis() + "_" + imageFile.getOriginalFilename();
			Path imagePath = Paths.get(uploadDir, imageFileName);
			Files.createDirectories(imagePath.getParent());
			Files.copy(imageFile.getInputStream(), imagePath, StandardCopyOption.REPLACE_EXISTING);
			member.setImagePath(imageFileName);
		}
		return repository.save(member);
	}

	public List<TblTeamMember> getAllMembers() {
		return repository.findAll();
	}

	public TblTeamMember toggleMemberStatus(Integer memberId) {
		TblTeamMember member = repository.findById(memberId)
				.orElseThrow(() -> new EntityNotFoundException("Team Member not found with id " + memberId));
		if (member.getStatus() == TblTeamMember.Status.Active) {
			member.setStatus(TblTeamMember.Status.Inactive);
		} else {
			member.setStatus(TblTeamMember.Status.Active);
		}
		return repository.save(member);
	}

	public ResponseEntity<Resource> getImage(String filename) {
		try {
			Path filePath = Paths.get(uploadDir).resolve(filename).normalize();
			Resource resource = new UrlResource(filePath.toUri());

			if (!resource.exists()) {
				return ResponseEntity.notFound().build();
			}

			return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG)
					.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
					.body(resource);

		} catch (Exception e) {
			return ResponseEntity.internalServerError().build();
		}
	}
}
