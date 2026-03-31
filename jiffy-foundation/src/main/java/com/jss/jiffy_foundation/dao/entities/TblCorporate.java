package com.jss.jiffy_foundation.dao.entities;

import java.util.Date;

import jakarta.persistence.*;

@Entity
@Table(name = "tbl_corporate")
public class TblCorporate {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "corporate_id")
	private int corporateId;

	@Column(name = "name")
	private String name;

	@Column(name = "designation_name")
	private String designationName;

	@Column(name = "organization_name")
	private String organizationName;

	@Column(name = "email")
	private String email;

	@Column(name = "phone", length = 20)
	private String phone;

	@Column(name = "address", columnDefinition = "TEXT")
	private String address;

	@Column(name = "city")
	private String city;

	@Column(name = "state")
	private String state;

	@Column(name = "pin_code", length = 10)
	private String pinCode;

	@Column(name = "country")
	private String country;

	@Column(name = "message", columnDefinition = "TEXT")
	private String message;

	@Column(name = "goal_involve", columnDefinition = "TEXT")
	private String goalInvolve;

	@Column(name = "upload_file_pdf_path")
	private String uploadFilePdfPath;

	@Column(name = "upload_image_path")
	private String uploadImagePath;

	@Temporal(TemporalType.TIMESTAMP)
	@Column(name = "creation_date")
	private Date creationDate;

	public int getCorporateId() {
		return corporateId;
	}

	public void setCorporateId(int corporateId) {
		this.corporateId = corporateId;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getDesignationName() {
		return designationName;
	}

	public void setDesignationName(String designationName) {
		this.designationName = designationName;
	}

	public String getOrganizationName() {
		return organizationName;
	}

	public void setOrganizationName(String organizationName) {
		this.organizationName = organizationName;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public String getCity() {
		return city;
	}

	public void setCity(String city) {
		this.city = city;
	}

	public String getState() {
		return state;
	}

	public void setState(String state) {
		this.state = state;
	}

	public String getPinCode() {
		return pinCode;
	}

	public void setPinCode(String pinCode) {
		this.pinCode = pinCode;
	}

	public String getCountry() {
		return country;
	}

	public void setCountry(String country) {
		this.country = country;
	}

	public String getMessage() {
		return message;
	}

	public void setMessage(String message) {
		this.message = message;
	}

	public String getGoalInvolve() {
		return goalInvolve;
	}

	public void setGoalInvolve(String goalInvolve) {
		this.goalInvolve = goalInvolve;
	}

	public String getUploadFilePdfPath() {
		return uploadFilePdfPath;
	}

	public void setUploadFilePdfPath(String uploadFilePdfPath) {
		this.uploadFilePdfPath = uploadFilePdfPath;
	}

	public String getUploadImagePath() {
		return uploadImagePath;
	}

	public void setUploadImagePath(String uploadImagePath) {
		this.uploadImagePath = uploadImagePath;
	}

	public Date getCreationDate() {
		return creationDate;
	}

	public void setCreationDate(Date creationDate) {
		this.creationDate = creationDate;
	}

}
