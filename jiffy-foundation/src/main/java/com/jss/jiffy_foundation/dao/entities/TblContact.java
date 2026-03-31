package com.jss.jiffy_foundation.dao.entities;

import java.util.Date;

import jakarta.persistence.*;

@Entity
@Table(name = "tbl_contact")
public class TblContact {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Integer id;
	
	@Column(name = "full_name" , length = 100 , nullable = false)
	private String full_name;
	
	@Column(name = "email" , length = 191 , nullable =false)
	private String email;
	
	@Column(name  = "subject" , length = 255 ,nullable =false)
	private String subject;
	
	@Column(name = "messages" , length = 2000 , nullable  = false)
	private String messages;
	
	@Temporal(TemporalType.TIMESTAMP)
	@Column(name = "creation_date")
	private Date creationDate;

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public String getFull_name() {
		return full_name;
	}

	public void setFull_name(String full_name) {
		this.full_name = full_name;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getSubject() {
		return subject;
	}

	public void setSubject(String subject) {
		this.subject = subject;
	}

	public String getMessages() {
		return messages;
	}

	public void setMessages(String messages) {
		this.messages = messages;
	}

	public Date getCreationDate() {
		return creationDate;
	}

	public void setCreationDate(Date creationDate) {
		this.creationDate = creationDate;
	}
	
	
}
