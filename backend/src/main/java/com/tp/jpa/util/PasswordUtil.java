package com.tp.jpa.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordUtil {

    private static final BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();

    private PasswordUtil() {
    }

    public static String hashPassword(String password) {

        if (password == null || password.isBlank()) {
            throw new IllegalArgumentException(
                    "El password no puede estar vacío"
            );
        }

        return encoder.encode(password);
    }

    public static boolean verifyPassword(
            String password,
            String passwordHash
    ) {

        if (password == null || passwordHash == null
                || passwordHash.isBlank()) {
            return false;
        }

        return encoder.matches(password, passwordHash);
    }
}
