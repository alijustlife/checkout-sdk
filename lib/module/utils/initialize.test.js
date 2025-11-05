"use strict";

import { getPaymentSession } from "./initialize.js";
describe('getPaymentSession', () => {
  describe('with valid payment session', () => {
    it('should return the payment session when both id and payment_session_secret are provided', () => {
      // Arrange
      const paymentSession = {
        id: 'ps_test_12345',
        payment_session_secret: 'secret_test_67890'
      };

      // Act
      const result = getPaymentSession({
        paymentSession
      });

      // Assert
      expect(result).toStrictEqual({
        paymentSessionId: paymentSession.id,
        paymentSessionSecret: paymentSession.payment_session_secret
      });
      expect(result).not.toBeNull();
      expect(result?.paymentSessionId).toBe('ps_test_12345');
      expect(result?.paymentSessionSecret).toBe('secret_test_67890');
    });
    it('should return the payment session with non-empty strings', () => {
      // Arrange
      const paymentSession = {
        id: 'a',
        payment_session_secret: 'b'
      };

      // Act
      const result = getPaymentSession({
        paymentSession
      });

      // Assert
      expect(result).toEqual({
        paymentSessionId: paymentSession.id,
        paymentSessionSecret: paymentSession.payment_session_secret
      });
      expect(result).not.toBeNull();
    });
  });
  describe('with invalid payment session', () => {
    it('should return null when payment session has empty id', () => {
      // Arrange
      const paymentSession = {
        id: '',
        payment_session_secret: 'secret_test_67890'
      };

      // Act
      const result = getPaymentSession({
        paymentSession
      });

      // Assert
      expect(result).toBeNull();
    });
    it('should return null when payment session has empty payment_session_secret', () => {
      // Arrange
      const paymentSession = {
        id: 'ps_test_12345',
        payment_session_secret: ''
      };

      // Act
      const result = getPaymentSession({
        paymentSession
      });

      // Assert
      expect(result).toBeNull();
    });
    it('should return null when both id and payment_session_secret are empty', () => {
      // Arrange
      const paymentSession = {
        id: '',
        payment_session_secret: ''
      };

      // Act
      const result = getPaymentSession({
        paymentSession
      });

      // Assert
      expect(result).toBeNull();
    });
  });
  describe('without payment session', () => {
    it('should return empty payment session when no payment session is provided', () => {
      // Act
      const result = getPaymentSession({});

      // Assert
      expect(result).toEqual({
        paymentSessionId: '',
        paymentSessionSecret: ''
      });
      expect(result).not.toBeNull();
    });
    it('should return empty payment session when payment session is explicitly undefined', () => {
      // Act
      const result = getPaymentSession({
        paymentSession: undefined
      });

      // Assert
      expect(result).toEqual({
        paymentSessionId: '',
        paymentSessionSecret: ''
      });
      expect(result).not.toBeNull();
    });
  });
});