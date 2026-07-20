package com.mb.clinicconnect.auth.config;

import com.mb.clinicconnect.auth.jwt.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .formLogin(formLogin -> formLogin.disable())
                .httpBasic(httpBasic -> httpBasic.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/v1/auth/**").permitAll()
                        .requestMatchers("/api/v1/specializations").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/v1/doctors").permitAll()
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/v1/doctors/me",
                                "/api/v1/doctors/appointments"
                        ).hasRole("DOCTOR")
                        .requestMatchers(HttpMethod.GET, "/api/v1/doctors/{doctorId}").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/v1/consultation-types/{consultationTypeId}/available-slots").hasRole("PATIENT")
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/v1/appointments"
                        ).hasRole("PATIENT")
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/v1/appointments/me"
                        ).hasRole("PATIENT")
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/v1/appointments/{appointmentId}"
                        ).authenticated()
                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/v1/appointments/{appointmentId}/cancel"
                        ).authenticated()
                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/v1/appointments/{appointmentId}/complete",
                                "/api/v1/appointments/{appointmentId}/no-show",
                                "/api/v1/appointments/{appointmentId}/notes"
                        ).hasRole("DOCTOR")
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
