package com.example.demo.entity.enums;

/**
 * ProblemStatus enum - English identifiers only.
 * Note: changing enum names may require database migration if existing rows store the old names.
 */
public enum ProblemStatus {
	OUTPATIENT,
	INPATIENT,
	EMERGENCY,
	OPERATING_ROOM,
	INTENSIVE_CARE
}
