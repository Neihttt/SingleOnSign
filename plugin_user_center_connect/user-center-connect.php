<?php
/*
Plugin Name: User Center Connect
Description: Kết nối đăng nhập với hệ thống quản lý tài khoản trung tâm.
Version: 1.0
Author: Bạn
*/

add_filter('authenticate', 'ucc_remote_login', 20, 3);

function ucc_remote_login($user, $username, $password) {
    $api_url = 'https://api.yourdomain.com/api/users/login';
    $apikey = 'YOUR_API_KEY_HERE';

    $response = wp_remote_post($api_url, [
        'body' => [
            'username' => $username,
            'password' => $password,
            'apikey'   => $apikey
        ]
    ]);

    if (is_wp_error($response)) {
        return new WP_Error('remote_error', 'Lỗi kết nối máy chủ.');
    }

    $body = json_decode(wp_remote_retrieve_body($response), true);

    if ($body['success']) {
        $user = get_user_by('login', $username);
        if (!$user) {
            $user_id = wp_create_user($username, $password, $username.'@example.com');
            $user = get_user_by('id', $user_id);
        }
        return $user;
    } else {
        return new WP_Error('invalid_login', 'Sai tài khoản hoặc mật khẩu.');
    }
}