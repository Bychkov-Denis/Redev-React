import { Modal } from 'antd';

const RegistrationModal = ({ userData, isModalOpen, onCancel, handleOk }) => {
  return (
    <Modal
      title="Registration modal"
      closable={{ 'aria-label': 'Custom Close Button' }}
      open={isModalOpen}
      onOk={handleOk}
      onCancel={onCancel}
    >
      <p>{JSON.stringify(userData)}</p>
      <strong>Registration completed successfully</strong>
    </Modal>
  );
};

export default RegistrationModal;
