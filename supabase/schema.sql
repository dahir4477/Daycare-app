-- CareNest Daycare Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Children table
CREATE TABLE IF NOT EXISTS children (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  child_name TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  parent_name TEXT NOT NULL,
  parent_phone TEXT NOT NULL,
  parent_email TEXT NOT NULL,
  emergency_contact TEXT NOT NULL,
  emergency_phone TEXT NOT NULL,
  allergies TEXT,
  medical_notes TEXT,
  classroom TEXT NOT NULL,
  enrollment_date DATE NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'graduated')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  user_id UUID REFERENCES auth.users(id)
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_children_status ON children(status);
CREATE INDEX IF NOT EXISTS idx_children_classroom ON children(classroom);
CREATE INDEX IF NOT EXISTS idx_children_user_id ON children(user_id);

-- Enable Row Level Security
ALTER TABLE children ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Users can view all children
CREATE POLICY "Users can view children"
  ON children
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- Users can insert children
CREATE POLICY "Users can insert children"
  ON children
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Users can update children
CREATE POLICY "Users can update children"
  ON children
  FOR UPDATE
  USING (auth.role() = 'authenticated');

-- Users can delete children
CREATE POLICY "Users can delete children"
  ON children
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update updated_at
CREATE TRIGGER update_children_updated_at
  BEFORE UPDATE ON children
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Attendance table (optional, for future use)
CREATE TABLE IF NOT EXISTS attendance (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  child_id UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  check_in_time TIMESTAMPTZ NOT NULL,
  check_out_time TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_attendance_child_id ON attendance(child_id);
CREATE INDEX IF NOT EXISTS idx_attendance_check_in ON attendance(check_in_time);

-- Enable RLS for attendance
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view attendance"
  ON attendance FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Users can insert attendance"
  ON attendance FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update attendance"
  ON attendance FOR UPDATE
  USING (auth.role() = 'authenticated');
