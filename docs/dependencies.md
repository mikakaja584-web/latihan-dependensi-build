# Dokumentasi Dependency Hell

## 1. Permasalahan

Terdapat dua service yang membutuhkan versi library berbeda:

- Service A menggunakan chalk versi 4.1.2.
- Service B menggunakan chalk versi 5.3.0.

Perbedaan versi tersebut berpotensi menimbulkan konflik dependensi apabila kedua service menggunakan lingkungan yang sama.

## 2. Strategi Penyelesaian

Strategi yang dipilih adalah isolasi menggunakan Docker Container.

Setiap service memiliki Dockerfile, package.json, package-lock.json, dan container masing-masing.

## 3. Implementasi

| Komponen | Service A | Service B |
|---|---|---|
| Library | chalk | chalk |
| Versi | 4.1.2 | 5.3.0 |
| Container | service-a | service-b |
| Port | 3001 | 3002 |

Kedua service dijalankan secara terpisah menggunakan Docker sehingga masing-masing dapat menggunakan versi dependensi yang dibutuhkan.

## 4. Alasan Pemilihan Strategi

Isolasi container dipilih karena setiap service memiliki lingkungan dependensi sendiri. Dengan demikian, perbedaan versi library tidak saling mengganggu.

## 5. Trade-off

**Kelebihan:**
- Menghindari konflik versi dependensi.
- Setiap service memiliki lingkungan yang terisolasi.
- Service dapat dijalankan secara bersamaan.

**Kekurangan:**
- Membutuhkan resource tambahan untuk menjalankan beberapa container.
- Setiap service memerlukan konfigurasi dan pemeliharaan container sendiri.

## 6. Kesimpulan

Isolasi menggunakan Docker Container berhasil menjadi solusi untuk menjalankan dua service dengan versi dependensi berbeda pada satu server tanpa konflik versi library.
