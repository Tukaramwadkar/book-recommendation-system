
package com.book.recommendation.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter) {

        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    // CORS Configuration
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOriginPatterns(List.of(
                "http://localhost:*",
                "http://127.0.0.1:*"
        ));

        configuration.setAllowedMethods(List.of(
                "GET", "POST", "PUT", "DELETE", "OPTIONS"
        ));

        configuration.setAllowedHeaders(List.of(
                "Authorization",
                "Content-Type"
        ));

        configuration.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .cors(Customizer.withDefaults())

            .csrf(csrf -> csrf.disable())

            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .authorizeHttpRequests(auth -> auth

                // Allow CORS preflight requests
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Public APIs
                .requestMatchers(
                    "/api/users/register",
                    "/api/users/login",
                    "/",
                    "/about"
                ).permitAll()

                // ADMIN ONLY: Manage Users
                .requestMatchers(HttpMethod.GET, "/api/users/all")
                    .hasRole("ADMIN")

                // ADMIN ONLY: Manage Books
                .requestMatchers(HttpMethod.POST, "/api/books/**")
                    .hasRole("ADMIN")

                .requestMatchers(HttpMethod.PUT, "/api/books/**")
                    .hasRole("ADMIN")

                .requestMatchers(HttpMethod.DELETE, "/api/books/**")
                    .hasRole("ADMIN")

                // USER AND ADMIN: View Books
                .requestMatchers(HttpMethod.GET, "/api/books/**")
                    .hasAnyRole("USER", "ADMIN")

                // All other APIs require authentication
                .anyRequest().authenticated()
            )

            // Handle 401 and 403 responses
            .exceptionHandling(exception -> exception

                .authenticationEntryPoint((request, response, authException) -> {

                    response.setStatus(HttpStatus.UNAUTHORIZED.value());
                    response.setContentType("application/json");

                    response.getWriter().write(
                        "{\"message\":\"Authentication required\"}"
                    );
                })

                .accessDeniedHandler((request, response, accessDeniedException) -> {

                    response.setStatus(HttpStatus.FORBIDDEN.value());
                    response.setContentType("application/json");

                    response.getWriter().write(
                        "{\"message\":\"Access denied\"}"
                    );
                })
            )

            // Add JWT Filter
            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}
