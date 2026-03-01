import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Form, Input, Select } from 'antd';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import RegistrationModal from './RegistrationModal';

const registrationSheme = yup.object({
  username: yup
    .string()
    .required('Username is required')
    .min(6, 'Username must be at least 6 characters'),
  email: yup
    .string()
    .required('Email is required')
    .email('Invalid email format'),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter'),
  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords must match'),
  dateOfBirth: yup.string().required('Date of birth is required'),
  gender: yup.string().required('Please select your gender'),
  phoneNumber: yup
    .number()
    .required('Phone number is required')
    .typeError('Phone number must be a number'),
});

const RegistrationForm = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
    resolver: yupResolver(registrationSheme),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      dateOfBirth: '',
      gender: undefined,
      phoneNumber: '',
    },
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userData, setUserData] = useState(null);

  const onSubmit = userData => {
    setUserData(userData);
    setIsModalOpen(true);
    reset();
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Form
        name="registrationForm"
        size="large"
        layout="vertical"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        style={{ maxWidth: '600px' }}
        autoComplete="off"
        onFinish={handleSubmit(onSubmit)}
      >
        <Form.Item
          label="Username:"
          name="username"
          style={{ marginBottom: '10px' }}
          help={errors.username?.message}
          validateStatus={errors.username ? 'error' : ''}
        >
          <Controller
            name="username"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Enter username" />
            )}
          />
        </Form.Item>
        <Form.Item
          label="Email:"
          name="email"
          style={{ marginBottom: '10px' }}
          help={errors.email?.message}
          validateStatus={errors.email ? 'error' : ''}
        >
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Enter email" />
            )}
          />
        </Form.Item>
        <Form.Item
          label="Password:"
          name="password"
          style={{ marginBottom: '10px' }}
          help={errors.password?.message}
          validateStatus={errors.password ? 'error' : ''}
        >
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <Input.Password {...field} placeholder="Enter password" />
            )}
          />
        </Form.Item>
        <Form.Item
          label="Confirm password:"
          name="confirmPassword"
          style={{ marginBottom: '10px' }}
          help={errors.confirmPassword?.message}
          validateStatus={errors.confirmPassword ? 'error' : ''}
        >
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <Input.Password {...field} placeholder="Confirm password" />
            )}
          />
        </Form.Item>
        <Form.Item
          label="Date of Birth:"
          name="dateOfBirth"
          style={{ marginBottom: '10px' }}
          help={errors.dateOfBirth?.message}
          validateStatus={errors.dateOfBirth ? 'error' : ''}
        >
          <Controller
            name="dateOfBirth"
            control={control}
            render={({ field }) => (
              <Input {...field} type="date" placeholder="Enter date of birth" />
            )}
          />
        </Form.Item>
        <Form.Item
          label="Gender:"
          name="gender"
          style={{ marginBottom: '10px' }}
          help={errors.gender?.message}
          validateStatus={errors.gender ? 'error' : ''}
        >
          <Controller
            name="gender"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                allowClear
                placeholder="Select gender"
                options={[
                  { label: 'Male', value: 'male' },
                  { label: 'Female', value: 'female' },
                  { label: 'Other', value: 'other' },
                ]}
                onChange={value => field.onChange(value)}
              />
            )}
          />
        </Form.Item>
        <Form.Item
          label="Phone number:"
          name="phoneNumber"
          style={{ marginBottom: '20px' }}
          help={errors.phoneNumber?.message}
          validateStatus={errors.phoneNumber ? 'error' : ''}
        >
          <Controller
            name="phoneNumber"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Enter phone number" />
            )}
          />
        </Form.Item>
        <Form.Item>
          <Button
            type="primary"
            block={true}
            disabled={!isValid}
            htmlType="submit"
          >
            Registration
          </Button>
        </Form.Item>
      </Form>
      <RegistrationModal
        userData={userData}
        isModalOpen={isModalOpen}
        onCancel={handleModalClose}
        handleOk={handleOk}
      />
    </>
  );
};

export default RegistrationForm;
