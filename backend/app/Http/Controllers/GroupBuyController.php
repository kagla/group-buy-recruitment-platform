<?php

namespace App\Http\Controllers;

use App\Models\GroupBuy;
use Illuminate\Http\Request;

class GroupBuyController extends Controller
{
    public function index()
    {
        GroupBuy::where('status', 'active')
            ->where('deadline', '<', now()->toDateString())
            ->update(['status' => 'closed']);

        return GroupBuy::orderByDesc('created_at')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image_url' => 'nullable|string|max:2048',
            'target_count' => 'required|integer|min:2',
            'deadline' => 'required|date|after:today',
        ]);

        $groupBuy = GroupBuy::create($validated);

        return response()->json($groupBuy, 201);
    }

    public function show(GroupBuy $groupBuy)
    {
        return $groupBuy;
    }

    public function join(GroupBuy $groupBuy)
    {
        if ($groupBuy->status !== 'active') {
            return response()->json(['message' => '이미 마감된 공동구매입니다.'], 422);
        }

        if ($groupBuy->current_count >= $groupBuy->target_count) {
            return response()->json(['message' => '모집 인원이 가득 찼습니다.'], 422);
        }

        $groupBuy->increment('current_count');

        if ($groupBuy->current_count >= $groupBuy->target_count) {
            $groupBuy->update(['status' => 'closed']);
        }

        return $groupBuy->fresh();
    }
}
