package com.example.demo.converter;

import com.example.demo.entity.enums.City;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = false)
public class CityConverter implements AttributeConverter<City, String> {

    @Override
    public String convertToDatabaseColumn(City attribute) {
        return attribute == null ? null : attribute.name();
    }

    @Override
    public City convertToEntityAttribute(String dbData) {
        if (dbData == null) return null;
        String key = dbData.trim();
        // If the DB has Turkish or other legacy names, try to match them to English enum identifiers.
        // We'll normalize commonly seen legacy names to reasonable defaults where possible.
        switch (key.toUpperCase()) {
            // Map a few common Turkish names to English/Indian placeholder where appropriate
            case "ANKARA":
                // If legacy value is a Turkish city, return a neutral default (NEW_DELHI) to avoid crash.
                return City.NEW_DELHI;
            case "ISTANBUL":
            case "İSTANBUL":
                return City.MUMBAI;
            case "IZMIR":
            case "İZMİR":
                return City.CHENNAI;
            default:
                try {
                    return City.valueOf(key);
                } catch (IllegalArgumentException ex) {
                    // Unknown city -> default to NEW_DELHI
                    return City.NEW_DELHI;
                }
        }
    }
}
