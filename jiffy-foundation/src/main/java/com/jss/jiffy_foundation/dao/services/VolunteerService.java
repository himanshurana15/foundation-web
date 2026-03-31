package com.jss.jiffy_foundation.dao.services;

import com.jss.jiffy_foundation.dao.entities.TblVolunteer;
import com.jss.jiffy_foundation.dao.repository.VolunteerRepository;
import com.jss.jiffy_foundation.dto.VolunteerDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Date;

@Service
public class VolunteerService {

	@Autowired
	private VolunteerRepository volunteerRepository;

	private String capitalizeFirstLetter(String value) {
		if (value == null || value.isEmpty()) {
			return value;
		}
		return value.substring(0, 1).toUpperCase() + value.substring(1).toLowerCase();
	}

	public TblVolunteer registerVolunteer(VolunteerDTO volunteerDTO) throws IOException {
		TblVolunteer volunteer = new TblVolunteer();
		volunteer.setFullName(capitalizeFirstLetter(volunteerDTO.getFullName()));
		volunteer.setEmail(volunteerDTO.getEmail());
		volunteer.setPhoneNumber(volunteerDTO.getPhoneNumber());
		volunteer.setAddress(volunteerDTO.getAddress());
		volunteer.setState(volunteerDTO.getState());
		volunteer.setCountry(volunteerDTO.getCountry());
		volunteer.setAgeGroup(volunteerDTO.getAgeGroup());
		volunteer.setOccupation(volunteerDTO.getOccupation());
		volunteer.setCreationDate(new Date());
		String uploadDir = "uploads/";
		// Save Image file
		MultipartFile imageFile = volunteerDTO.getImageFile();
		if (imageFile != null && !imageFile.isEmpty()) {
			String imageFileName = System.currentTimeMillis() + "_" + imageFile.getOriginalFilename();
			Path imagePath = Paths.get(uploadDir, imageFileName);
			Files.createDirectories(imagePath.getParent());
			Files.copy(imageFile.getInputStream(), imagePath, StandardCopyOption.REPLACE_EXISTING);

			volunteer.setImage(imagePath.toString()); // path DB me save hoga
		}

		return volunteerRepository.save(volunteer);
	}
}
