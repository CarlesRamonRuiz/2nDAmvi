package com.example.apirest;

import android.content.Context;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteDatabase.CursorFactory;
import android.database.sqlite.SQLiteOpenHelper;

public class PreusBBDD extends SQLiteOpenHelper {

    String sqlCreacion = "CREATE TABLE preus (id integer primary key autoincrement, "
            + "hora text not null, preu real not null);";

    public PreusBBDD(Context context, String name, CursorFactory factory, int version) {
        super(context, name, factory, version);
    }

    @Override
    public void onCreate(SQLiteDatabase db) {
        db.execSQL(sqlCreacion);
    }

    @Override
    public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        db.execSQL("DROP TABLE IF EXISTS preus");
        db.execSQL(sqlCreacion);
    }
}
