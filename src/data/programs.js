/**
 * SAMPLE program records for the program finder. Tuition figures are rough
 * yearly estimates in USD for comparison only — always confirm current fees
 * on the university’s official website.
 */
const p = (id, title, university, country, degree, subject, intakes, tuitionUSD, duration, mode = 'On campus') => ({
  id,
  title,
  university,
  country,
  degree,
  subject,
  intakes,
  tuitionUSD,
  duration,
  mode,
});

export const programs = [
  p('p1', 'MSc Data Science', 'University of Manchester', 'United Kingdom', "Master's", 'Computer Science', ['September / October'], 36000, '1 year'),
  p('p2', 'BSc Business Management', 'King’s College London', 'United Kingdom', "Bachelor's", 'Business', ['September / October'], 34000, '3 years'),
  p('p3', 'MSc Global Health', 'University of Edinburgh', 'United Kingdom', "Master's", 'Medicine', ['September / October'], 39000, '1 year', 'Online'),
  p('p4', 'MS Computer Science', 'Arizona State University', 'United States', "Master's", 'Computer Science', ['January / February', 'September / October'], 30000, '1.5–2 years'),
  p('p5', 'BS Mechanical Engineering', 'Purdue University', 'United States', "Bachelor's", 'Engineering', ['September / October'], 30000, '4 years'),
  p('p6', 'PhD Electrical Engineering', 'Purdue University', 'United States', 'PhD', 'Engineering', ['September / October', 'January / February'], 0, '4–6 years (funded positions)'),
  p('p7', 'MEng Electrical & Computer Engineering', 'University of Toronto', 'Canada', "Master's", 'Engineering', ['September / October'], 45000, '1–1.5 years'),
  p('p8', 'BA International Relations', 'University of British Columbia', 'Canada', "Bachelor's", 'Social Sciences', ['September / October'], 32000, '4 years'),
  p('p9', 'Diploma in Information Technology', 'Monash University', 'Australia', 'Diploma', 'Computer Science', ['January / February', 'May'], 22000, '8–12 months'),
  p('p10', 'Master of Business Analytics', 'University of Melbourne', 'Australia', "Master's", 'Business', ['January / February', 'May'], 38000, '1.5 years'),
  p('p11', 'Bachelor of Pharmacy (Honours)', 'Monash University', 'Australia', "Bachelor's", 'Medicine', ['January / February'], 36000, '4 years'),
  p('p12', 'MSc Informatics', 'Technical University of Munich', 'Germany', "Master's", 'Computer Science', ['September / October', 'May'], 7000, '2 years'),
  p('p13', 'MSc Automotive Engineering', 'RWTH Aachen University', 'Germany', "Master's", 'Engineering', ['September / October'], 2000, '2 years'),
  p('p14', 'Master in International Security', 'Sciences Po', 'France', "Master's", 'Social Sciences', ['September / October'], 22000, '2 years'),
  p('p15', 'MSc Architecture', 'Politecnico di Milano', 'Italy', "Master's", 'Arts', ['September / October'], 4000, '2 years'),
  p('p16', 'BSc Design (Product)', 'Politecnico di Milano', 'Italy', "Bachelor's", 'Arts', ['September / October'], 4000, '3 years'),
  p('p17', 'Diploma in Hospitality Management', 'Taylor’s University', 'Malaysia', 'Diploma', 'Business', ['January / February', 'May', 'September / October'], 6000, '2.5 years'),
  p('p18', 'BSc (Hons) Computer Science', 'Taylor’s University', 'Malaysia', "Bachelor's", 'Computer Science', ['January / February', 'September / October'], 8000, '3 years'),
  p('p19', 'MSc Computer Science', 'Trinity College Dublin', 'Ireland', "Master's", 'Computer Science', ['September / October'], 30000, '1 year'),
  p('p20', 'MSc Business Analytics', 'Trinity College Dublin', 'Ireland', "Master's", 'Business', ['September / October'], 27000, '1 year'),
  p('p21', 'Master of Engineering', 'University of Auckland', 'New Zealand', "Master's", 'Engineering', ['January / February', 'May'], 32000, '1.5 years'),
  p('p22', 'PhD Environmental Science', 'University of Auckland', 'New Zealand', 'PhD', 'Engineering', ['January / February', 'May', 'September / October'], 7000, '3–4 years'),
  p('p23', 'BA Fine Arts', 'University of British Columbia', 'Canada', "Bachelor's", 'Arts', ['September / October'], 32000, '4 years'),
  p('p24', 'MBA', 'Arizona State University', 'United States', "Master's", 'Business', ['September / October'], 48000, '2 years', 'Online'),
];
