package notes.system.service.impl;

import lombok.RequiredArgsConstructor;
import notes.system.dto.LoginRequest;
import notes.system.dto.LoginResponse;
import notes.system.entity.User;
import notes.system.exception.InvalidCredentialsException;
import notes.system.exception.UserAlreadyExistsException;
import notes.system.repository.UserRepository;
import notes.system.service.JwtService;
import notes.system.service.RedisService;
import notes.system.service.UserService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RedisService redisService;

    @Override
    public User registerUser(User user) {
        if(userRepository.existsByEmail(user.getEmail())) {
            throw new UserAlreadyExistsException("Email already exists");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    @Override
    public LoginResponse loginUser(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid Email or Password"));

        if(!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid Email or Password");
        }

        String token = jwtService.generateToken(user);

        redisService.saveToken(
                user.getId(),
                token,
                jwtService.getJwtExpirationTime()
        );

        return LoginResponse.builder()
                .token(token)
                .type("Bearer")
                .build();
    }

    @Override
    public void logout(String token) {
        Long userId = jwtService.extractUserId(token);
        redisService.deleteToken(userId);
    }
}
