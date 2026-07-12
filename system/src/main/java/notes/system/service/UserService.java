package notes.system.service;

import notes.system.dto.LoginRequest;
import notes.system.dto.LoginResponse;
import notes.system.entity.User;

public interface UserService {

    User registerUser(User user);

    LoginResponse loginUser(LoginRequest request);

    void logout(String token);
}
