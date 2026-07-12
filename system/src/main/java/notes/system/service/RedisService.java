package notes.system.service;

public interface RedisService {

    void saveToken(Long userId , String token , long expirationMillis);

    String getToken(Long userId);

    void deleteToken(Long userId);
}
