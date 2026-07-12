package notes.system.service.impl;

import lombok.RequiredArgsConstructor;
import notes.system.service.RedisService;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class RedisServiceImpl implements RedisService {

    private final StringRedisTemplate stringRedisTemplate;

    @Override
    public void saveToken(Long userId , String token , long expirationMillis){

        String key = "auth:user:" + userId;

        stringRedisTemplate.opsForValue().set(
                key,
                token,
                expirationMillis,
                TimeUnit.MILLISECONDS
        );
    }

    @Override
    public String getToken(Long userId) {

        String key = "auth:user:" + userId;

        return stringRedisTemplate.opsForValue().get(key);
    }

    @Override
    public void deleteToken(Long userId) {
        String key = "auth:user:" + userId;
        stringRedisTemplate.delete(key);
    }
}
