<?php

namespace Database\Seeders;

use App\Models\GroupBuy;
use Illuminate\Database\Seeder;

class GroupBuySeeder extends Seeder
{
    public function run(): void
    {
        GroupBuy::insert([
            [
                'title' => '애플 아이패드 프로 공동구매',
                'description' => '아이패드 프로 M4 11인치를 공동구매합니다. 10명 이상 모이면 개당 15% 할인된 가격에 구매 가능합니다.',
                'image_url' => 'https://picsum.photos/seed/ipad/400/300',
                'target_count' => 10,
                'current_count' => 7,
                'deadline' => now()->addDays(5)->toDateString(),
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => '유기농 과일 박스 공동구매',
                'description' => '제주산 유기농 한라봉 5kg 박스입니다. 산지 직송으로 신선하게 배달됩니다. 최소 5명 이상 모여야 주문 가능합니다.',
                'image_url' => 'https://picsum.photos/seed/fruit/400/300',
                'target_count' => 5,
                'current_count' => 5,
                'deadline' => now()->addDays(3)->toDateString(),
                'status' => 'closed',
                'created_at' => now()->subDays(2),
                'updated_at' => now()->subDay(),
            ],
            [
                'title' => '캠핑 텐트 공동구매',
                'description' => '4인용 원터치 텐트를 공동구매합니다. 정가 대비 30% 할인! 여름 캠핑 시즌 전에 준비하세요.',
                'image_url' => 'https://picsum.photos/seed/tent/400/300',
                'target_count' => 8,
                'current_count' => 2,
                'deadline' => now()->addDays(14)->toDateString(),
                'status' => 'active',
                'created_at' => now()->subDay(),
                'updated_at' => now()->subDay(),
            ],
            [
                'title' => '프리미엄 커피 원두 공동구매',
                'description' => '에티오피아 예가체프 스페셜티 원두 1kg을 공동구매합니다. 로스팅 후 3일 이내 발송됩니다.',
                'image_url' => 'https://picsum.photos/seed/coffee/400/300',
                'target_count' => 15,
                'current_count' => 3,
                'deadline' => now()->addDays(7)->toDateString(),
                'status' => 'active',
                'created_at' => now()->subHours(12),
                'updated_at' => now()->subHours(12),
            ],
            [
                'title' => '블루투스 이어폰 공동구매 (마감)',
                'description' => '이 공동구매는 마감일이 지났습니다.',
                'image_url' => 'https://picsum.photos/seed/earbuds/400/300',
                'target_count' => 20,
                'current_count' => 8,
                'deadline' => now()->subDays(2)->toDateString(),
                'status' => 'active',
                'created_at' => now()->subDays(10),
                'updated_at' => now()->subDays(10),
            ],
        ]);
    }
}
