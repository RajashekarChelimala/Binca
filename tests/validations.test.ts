import { describe, it, expect } from 'vitest';
import {
  InquiryFormSchema,
  AdminLoginSchema,
  ProductCategorySchema,
  ProductSchemaValidation,
} from '../src/lib/validations';

describe('Zod Validations', () => {
  describe('InquiryFormSchema', () => {
    it('accepts a valid commercial B2B quotation inquiry', () => {
      const validData = {
        customerName: 'Salim Al Harthy',
        companyName: 'Muscat Steaks & Grills',
        email: 'procurement@muscatsteaks.om',
        phone: '+968 9123 4567',
        countryOrArea: 'Muscat, Oman',
        productOrCategoryInterest: 'Imported Beef Ribeye',
        estimatedQuantity: '500 kg monthly',
        preferredPackaging: 'Vacuum packed',
        message: 'Looking for a reliable chilled beef ribeye supplier for three restaurant branches.',
        consentPrivacy: true,
      };

      const result = InquiryFormSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('rejects inquiry if privacy consent is false', () => {
      const invalidData = {
        customerName: 'John Doe',
        companyName: 'Catering Co',
        email: 'john@catering.com',
        phone: '+968 9123 4567',
        message: 'Need prices for poultry cartons.',
        consentPrivacy: false,
      };

      const result = InquiryFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('rejects inquiry with invalid email', () => {
      const invalidData = {
        customerName: 'John Doe',
        companyName: 'Catering Co',
        email: 'not-an-email',
        phone: '+968 9123 4567',
        message: 'Need prices for poultry cartons.',
        consentPrivacy: true,
      };

      const result = InquiryFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe('AdminLoginSchema', () => {
    it('validates proper login credentials', () => {
      const valid = {
        email: 'admin@bincainternational.com',
        password: 'SuperSecretPassword123!',
      };
      expect(AdminLoginSchema.safeParse(valid).success).toBe(true);
    });

    it('rejects short passwords', () => {
      const invalid = {
        email: 'admin@bincainternational.com',
        password: 'short',
      };
      expect(AdminLoginSchema.safeParse(invalid).success).toBe(false);
    });
  });

  describe('ProductCategorySchema', () => {
    it('validates bilingual category', () => {
      const valid = {
        slug: 'beef',
        name: { en: 'Beef', ar: 'لحوم الأبقار' },
        description: { en: 'Prime beef cuts', ar: 'قطع لحم بقري فاخرة' },
        sortOrder: 1,
        isPublished: true,
      };
      expect(ProductCategorySchema.safeParse(valid).success).toBe(true);
    });
  });
});
