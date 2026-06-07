import styled from 'styled-components';

export const ProfileContainer = styled.div`
  position: relative;
  display: inline-block;
`;

export const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--link-color);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
  transition: all 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const DropdownCard = styled.div`
  position: absolute;
  top: 50px;
  right: 0;
  width: 250px;
  background-color: var(--bg-secondary);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  padding: 8px 0;
  z-index: 1000;
  border: 1px solid var(--border-color);
  animation: dropdownFade 0.2s ease;

  @keyframes dropdownFade {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const UserEmail = styled.div`
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-color);
  font-size: 14px;
  margin-bottom: 8px;
  font-weight: 500;
`;

export const MenuItem = styled.div`
  padding: 10px 16px;
  display: flex;
  align-items: center;
  color: var(--text-color);
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background-color: var(--hover-color);
    color: var(--link-color);
  }

  &:active {
    transform: scale(0.98);
  }

  svg {
    margin-right: 12px;
    font-size: 18px;
    transition: transform 0.2s ease;
  }

  &:hover svg {
    transform: scale(1.1);
    color: var(--link-color);
  }
`;

export const Divider = styled.div`
  height: 1px;
  background-color: var(--border-color);
  margin: 8px 0;
`; 