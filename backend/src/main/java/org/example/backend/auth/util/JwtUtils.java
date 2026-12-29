
package org.example.backend.auth.util;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.example.backend.auth.service.UserDetailService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

@Component
public class JwtUtils {

    private final UserDetailService userDetailService;
    private final SecretKey KEY;

    // JWT expiration: 30 days
    private static final long EXPIRATION =
            1000L * 60 * 60 * 24 * 30;

    public JwtUtils(
            UserDetailService userDetailService,
            @Value("${jwt.secret}") String secret
    ) {

        this.userDetailService = userDetailService;

        this.KEY = Keys.hmacShaKeyFor(
                Decoders.BASE64.decode(secret)
        );
    }

    // =====================================
    // GENERATE PORTFOLIO USER TOKEN
    // =====================================

    public String generateToken(Long userId) {

        return Jwts.builder()
                .subject(String.valueOf(userId))
                .issuedAt(new Date())
                .expiration(
                        new Date(
                                System.currentTimeMillis() + EXPIRATION
                        )
                )
                .signWith(KEY)
                .compact();
    }

    // =====================================
    // GENERATE CUSTOMER TOKEN
    // Keep if customer authentication
    // still uses this backend.
    // =====================================

    public String generateCustomerToken(Long customerId) {

        return Jwts.builder()
                .subject(String.valueOf(customerId))
                .claim("accountType", "CUSTOMER")
                .issuedAt(new Date())
                .expiration(
                        new Date(
                                System.currentTimeMillis() + EXPIRATION
                        )
                )
                .signWith(KEY)
                .compact();
    }

    // =====================================
    // EXTRACT USER ID
    // =====================================

    public String extractUser(String token) {

        return extractClaims(token).getSubject();
    }

    // =====================================
    // EXTRACT CLAIMS
    // =====================================

    private Claims extractClaims(String token) {

        return Jwts.parser()
                .verifyWith(KEY)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    // =====================================
    // EXTRACT ACCOUNT TYPE
    // =====================================

    public String extractAccountType(String token) {

        Object accountType =
                extractClaims(token).get("accountType");

        // Existing portfolio tokens have no accountType claim.
        return accountType == null
                ? "ADMIN"
                : accountType.toString();
    }

    // =====================================
    // VALIDATE PORTFOLIO USER TOKEN
    // =====================================

    public boolean validation(String token) {

        try {

            if (isTokenExpired(token)) {
                return false;
            }

            Long userId = Long.valueOf(extractUser(token));

            UserDetails userDetails =
                    userDetailService.loadUserById(userId);

            return userDetails != null
                    && userDetails.isEnabled();

        } catch (Exception e) {

            return false;
        }
    }

    // =====================================
    // CHECK TOKEN EXPIRATION
    // =====================================

    public boolean isTokenExpired(String token) {

        try {

            Date expiration =
                    extractClaims(token).getExpiration();

            return expiration == null
                    || expiration.before(new Date());

        } catch (Exception e) {

            return true;
        }
    }
}
