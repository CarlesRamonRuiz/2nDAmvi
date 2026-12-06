package com.example.agenda;

import android.content.Context;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteDatabase.CursorFactory;
import android.database.sqlite.SQLiteOpenHelper;

public class MiAgendaBBDD extends SQLiteOpenHelper {
    String sqlCreacion = "CREATE TABLE agenda (id integer primary key autoincrement, "
            + "nom text not null, cognom text, adreca text, telefon text, email text, data text);";

    public MiAgendaBBDD(Context context, String name, CursorFactory factory, int version) {
        super(context, name, factory, version);
    }

    @Override
    public void onCreate(SQLiteDatabase db) {
        db.execSQL(sqlCreacion);
        db.execSQL("INSERT INTO agenda (nom, cognom, adreca, telefon, email, data) VALUES "
                + "('Carles', 'Ramon Ruiz', 'Carrer Copenhagen, n7, 1-1', '+34 676 76 67 76', 'carlesramonruiz@gmail.com', '12-10-2007');");
        db.execSQL("INSERT INTO agenda (nom, cognom, adreca, telefon, email, data) VALUES "
                + "('Christian', 'Mellado Martin', 'Avinguda Copenhagen, n7, 4-3', '+34 692 30 44 31', 'chmelladomarti@gmail.com', '12-10-2004');");
    }

    @Override
    public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        db.execSQL("DROP TABLE IF EXISTS agenda");
        db.execSQL(sqlCreacion);
    }
}
