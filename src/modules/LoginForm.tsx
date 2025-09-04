import React, { useState } from 'react';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input } from 'antd';
import { LogoIcon } from '../assets/icons';
import axios from 'axios';
import { useCookies } from 'react-cookie';
import { API } from '../hooks';

const LoginForm: React.FC = () => {
    const [, setCookies] = useCookies(["accessToken"])
    const [isLoading, setIsLoading] = useState<boolean> (false)
    const onFinish = (values: any) => {
      setIsLoading(true);
      axios.post(`${API}/user/login`, values).then(res => {
        setCookies("accessToken", res.data.accessToken)
        setIsLoading(false)
        location.pathname = "/"
        
      })
  };

  return (
    <div className='w-full'>
        <div className='flex items-center mb-[20px]'>
            <LogoIcon classList=''/>
            <span className='font-medium text-[20px]'>Admin paneli</span>
        </div>
    <Form
    className='!w-full'
      name="login"
      style={{ maxWidth: "100%" }}
      onFinish={onFinish}
    >
      <Form.Item
        name="username"
        rules={[{ required: true, message: 'Iltimos Username kiriting!' }]}
      >
        <Input size='large' allowClear  prefix={<UserOutlined />} placeholder="Kirish" />
      </Form.Item>
      <Form.Item
        name="password"
        rules={[{ required: true, message: 'Iltimos parol kiriting' }]}
      >
        <Input.Password size='large' allowClear prefix={<LockOutlined />} type="password" placeholder="Maxfiy so'z" />
      </Form.Item>
      <Form.Item className='mt-[20px]'>
        <Button loading={isLoading} className='!bg-[#bc8e5b] !mt-[10px]' size='middle' block type="primary" htmlType="submit">
          Kirish
        </Button>
      </Form.Item>
    </Form>
    </div>
  );
};

export default LoginForm;