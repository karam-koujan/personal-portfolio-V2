"use client";

import styled, { css } from "styled-components";
import { fadeInUp } from "../../../styles/animation";
const Send = styled.button`
  align-self: center;
  font-size: 1rem;
  padding: 1rem 3rem;
  transition: opacity 0.5s ease-in-out;
  &:hover,
  &:focus {
    opacity: 0.8;
  }
`;
const Email = styled.a``;
const Error = styled.span`
  color: red;
  font-weight: 100;
  transform: translateY(-100%);
`;
interface FormPropsI {
  $isVisible?: boolean;
}
const Form = styled.form<FormPropsI>`
  display: flex;
  flex-direction: column;
  opacity: 0;
  transform: translateY(20%);
  ${({ $isVisible }: FormPropsI) =>
    $isVisible
      ? css`
          animation-delay: 1s;
          animation-duration: 0.6s;
          animation-fill-mode: forwards;
          animation-name: ${fadeInUp};
          animation-timing-function: ease;
        `
      : null}
`;
const Label = styled.label``;
const Section = styled.section``;

export const Strong = styled.strong`
  color: var(--primary);
  letter-spacing: 0.5px;
`;
interface InputPropsI {
  $error?: boolean | string;
}
const Input = styled.input<InputPropsI>`
  color: var(--primary);
  font-size: 1rem;
  padding: 0.8rem 1rem;
  margin: 1rem 0 2rem 0;
  ${({ $error }: InputPropsI) =>
    $error
      ? css`
          border: 1px solid red;
        `
      : null}
  &:focus {
    outline: none;
  }
`;
const Text = styled.p`
  color: var(--primary);
  font-size: 1.1rem;
  margin: 2rem 0 2rem 0;
`;
const TextArea = styled.textarea<InputPropsI>`
  color: var(--primary);
  font-size: 1rem;
  height: 150px;
  margin: 1rem 0 2rem 0;
  padding: 0.5rem 1rem;
  resize: none;
  ${({ $error }: InputPropsI) =>
    $error
      ? css`
          border: 1px solid red;
        `
      : null}
  &:focus {
    outline: none;
  }
`;

export { Email, Error, Form, Label, Section, Send, Input, Text, TextArea };
