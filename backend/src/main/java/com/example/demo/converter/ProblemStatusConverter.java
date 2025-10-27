package com.example.demo.converter;

import com.example.demo.entity.enums.ProblemStatus;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = false)
public class ProblemStatusConverter implements AttributeConverter<ProblemStatus, String> {

    @Override
    public String convertToDatabaseColumn(ProblemStatus attribute) {
        return attribute == null ? null : attribute.name();
    }

    @Override
    public ProblemStatus convertToEntityAttribute(String dbData) {
        if (dbData == null) return null;
        String key = dbData.trim();
        // Map legacy Turkish values to new English enums
        switch (key.toUpperCase()) {
            case "AYAKTA":
                return ProblemStatus.OUTPATIENT;
            case "YATILIK":
                return ProblemStatus.INPATIENT;
            case "ACİL":
            case "ACIL":
                return ProblemStatus.EMERGENCY;
            case "AMELİYATHANE":
            case "AMELIYATHANE":
                return ProblemStatus.OPERATING_ROOM;
            case "YOĞUN_BAKIM":
            case "YOĞUN BAKIM":
            case "YOGUN_BAKIM":
            case "YOGUN BAKIM":
                return ProblemStatus.INTENSIVE_CARE;
            default:
                try {
                    return ProblemStatus.valueOf(key);
                } catch (IllegalArgumentException ex) {
                    // Unknown value - default to OUTPATIENT
                    return ProblemStatus.OUTPATIENT;
                }
        }
    }
}
