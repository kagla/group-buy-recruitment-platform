<?php

use App\Http\Controllers\GroupBuyController;
use Illuminate\Support\Facades\Route;

Route::get('/group-buys', [GroupBuyController::class, 'index']);
Route::post('/group-buys', [GroupBuyController::class, 'store']);
Route::get('/group-buys/{groupBuy}', [GroupBuyController::class, 'show']);
Route::post('/group-buys/{groupBuy}/join', [GroupBuyController::class, 'join']);
