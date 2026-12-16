package com.example.apirest;

import java.util.List;

public class Resposta {
    private List<Included> included;

    public List<Included> getIncluded() { return included; }
    public void setIncluded(List<Included> value) { this.included = value; }
}
