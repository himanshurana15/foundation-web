package com.jss.jiffy_foundation.dao.services;

import com.jss.jiffy_foundation.dao.entities.TblAuth;
import com.jss.jiffy_foundation.dao.repository.AuthRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;

@Service
public class AuthService {

	@Autowired
	private AuthRepository authRepository;

	// ✅ Create User
	public TblAuth createUser(TblAuth user) {
		user.setCreationDate(new Date());
		user.setUpdatedDate(new Date());
//        user.setStatus(TblAuth.AuthStatus.Active);
		return authRepository.save(user);
	}

	// ✅ Get All Users
	public List<TblAuth> getAllUsers() {
		return authRepository.findAll();
	}

	// ✅ Get User By ID
	public TblAuth getUserById(int id) {
		return authRepository.findById(id).orElse(null);
	}

	public TblAuth loginUser(String email, String password) {
		TblAuth user = authRepository.findByEmail(email);
		if (user != null && user.getPassword().equals(password)) {
			return user; // success
		}
		return null; // fail
	}

	// ✅ Update User
	public TblAuth updateUser(int id, TblAuth updatedUser) {
		TblAuth existingUser = authRepository.findById(id).orElse(null);
		if (existingUser != null) {
			existingUser.setFullName(updatedUser.getFullName());
			existingUser.setEmail(updatedUser.getEmail());
			existingUser.setPassword(updatedUser.getPassword());
			existingUser.setUpdatedDate(new Date());
			return authRepository.save(existingUser);
		}
		return null;
	}

	// ✅ Delete User
	public boolean deleteUser(int id) {
		if (authRepository.existsById(id)) {
			authRepository.deleteById(id);
			return true;
		}
		return false;
	}
}
