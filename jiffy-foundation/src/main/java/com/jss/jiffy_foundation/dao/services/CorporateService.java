package com.jss.jiffy_foundation.dao.services;

import java.io.IOException;
import java.util.Date;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import com.jss.jiffy_foundation.dao.entities.TblCorporate;
import com.jss.jiffy_foundation.dao.repository.CorporateRepository;
import com.jss.jiffy_foundation.dto.CorporateDTO;

@Service
public class CorporateService {
	@Autowired
	private CorporateRepository corporateRepository;

	private final String uploadDir = "uploads"; // tumhara uploads folder

	private String capitalizeFirstLetter(String value) {
		if (value == null || value.isEmpty()) {
			return value;
		}
		return value.substring(0, 1).toUpperCase() + value.substring(1);
	}

	public TblCorporate saveCorporatePartnership(CorporateDTO corporateDTO) throws IOException {
		TblCorporate corporate = new TblCorporate();
		corporate.setName(capitalizeFirstLetter(corporateDTO.getName()));
		corporate.setDesignationName(corporateDTO.getDesignationName());
		corporate.setOrganizationName(corporateDTO.getOrganizationName());
		corporate.setEmail(corporateDTO.getEmail());
		corporate.setPhone(corporateDTO.getPhone());
		corporate.setAddress(corporateDTO.getAddress());
		corporate.setCity(capitalizeFirstLetter(corporateDTO.getCity()));
		corporate.setState(capitalizeFirstLetter(corporateDTO.getState()));
		corporate.setPinCode(corporateDTO.getPinCode());
		corporate.setCountry(capitalizeFirstLetter(corporateDTO.getCountry()));
		corporate.setMessage(corporateDTO.getMessage());
		corporate.setGoalInvolve(corporateDTO.getGoalInvolve());
		corporate.setCreationDate(new Date());

		String uploadDir = "uploads/";
		// Save Image file
		MultipartFile imageFile = corporateDTO.getImageFile();
		if (imageFile != null && !imageFile.isEmpty()) {
			String imageFileName = System.currentTimeMillis() + "_" + imageFile.getOriginalFilename();
			Path imagePath = Paths.get(uploadDir, imageFileName);

			Files.createDirectories(imagePath.getParent());
			Files.copy(imageFile.getInputStream(), imagePath, StandardCopyOption.REPLACE_EXISTING);

			corporate.setUploadImagePath(imagePath.toString()); // path DB me save hoga
		}

		MultipartFile pdfFile = corporateDTO.getPdfFile();
		if (pdfFile != null && !pdfFile.isEmpty()) {
			String pdfFileName = System.currentTimeMillis() + "_" + pdfFile.getOriginalFilename();
			Path pdfPath = Paths.get(uploadDir, pdfFileName);

			Files.createDirectories(pdfPath.getParent());
			Files.copy(pdfFile.getInputStream(), pdfPath, StandardCopyOption.REPLACE_EXISTING);

			corporate.setUploadFilePdfPath(pdfPath.toString()); // path DB me save hoga
		}

		return corporateRepository.save(corporate);
	}

	public ResponseEntity<Resource> getFile(String filename) throws IOException {
		Path filePath = Paths.get(uploadDir).resolve(filename).normalize();
		Resource resource = new UrlResource(filePath.toUri());

		if (!resource.exists()) {
			throw new RuntimeException("File not found " + filename);
		}

		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
				.body(resource);
	}

}
