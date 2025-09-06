UPDATE users 
SET is_verified = 1, 
    is_email_verified = 1, 
    status = 'active', 
    verification_code = NULL, 
    verification_expires_at = NULL 
WHERE email = 'joshikhagendra83@gmail.com' 
AND is_verified = 0;