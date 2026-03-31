package com.jss.jiffy_foundation.dto;

import com.jss.jiffy_foundation.dao.entities.TblTeamMember;
import org.springframework.web.multipart.MultipartFile;
import java.util.Date;

public class TeamMemberDTO {
	private String fullName;
	private String designation;
	private String email;
	private String phoneNumber;
	private String address;
	private int age;
	private TblTeamMember.Gender gender;
	private String qualification;
	private String experienceDetails;
	private String joiningDate;
	private MultipartFile imageFile;

	public String getFullName() {
		return fullName;
	}

	public void setFullName(String fullName) {
		this.fullName = fullName;
	}

	public String getDesignation() {
		return designation;
	}

	public void setDesignation(String designation) {
		this.designation = designation;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPhoneNumber() {
		return phoneNumber;
	}

	public void setPhoneNumber(String phoneNumber) {
		this.phoneNumber = phoneNumber;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public int getAge() {
		return age;
	}

	public void setAge(int age) {
		this.age = age;
	}

	public TblTeamMember.Gender getGender() {
		return gender;
	}

	public void setGender(TblTeamMember.Gender gender) {
		this.gender = gender;
	}

	public String getQualification() {
		return qualification;
	}

	public void setQualification(String qualification) {
		this.qualification = qualification;
	}

	public String getExperienceDetails() {
		return experienceDetails;
	}

	public void setExperienceDetails(String experienceDetails) {
		this.experienceDetails = experienceDetails;
	}

	public String getJoiningDate() {
		return joiningDate;
	}

	public void setJoiningDate(String joiningDate) {
		this.joiningDate = joiningDate;
	}

	public MultipartFile getImageFile() {
		return imageFile;
	}

	public void setImageFile(MultipartFile imageFile) {
		this.imageFile = imageFile;
	}

}
