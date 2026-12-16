package com.example.apirest;

import retrofit2.Call;
import retrofit2.http.GET;
import retrofit2.http.Query;

public interface PreuService {
    String API_ROUTE = "/es/datos/mercados/precios-mercados-tiempo-real"; // URI del servei a partir de la base Url
    @GET(API_ROUTE)
    Call<Resposta> getPreus(@Query("start_date") String inici,
                            @Query("end_date") String fi,
                            @Query("time_trunc") String trunc); // preus per hores d'un dia
}
