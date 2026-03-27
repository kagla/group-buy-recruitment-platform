import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getGroupBuys } from '../api/groupBuys';

export default function GroupBuyList() {
  const [groupBuys, setGroupBuys] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGroupBuys()
      .then(setGroupBuys)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (groupBuys.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        등록된 공동구매가 없습니다.
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-end mb-6">
        <Link
          to="/create"
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          새 공동구매 만들기
        </Link>
      </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {groupBuys.map((item) => {
        const percent = Math.round((item.current_count / item.target_count) * 100);
        const isSuccess = item.current_count >= item.target_count;

        return (
          <Link
            key={item.id}
            to={`/group-buy/${item.id}`}
            className="block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
          >
            <div className="aspect-video bg-gray-100 overflow-hidden">
              {item.image_url ? (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                  </svg>
                </div>
              )}
            </div>

            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                {item.status === 'active' ? (
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-700">모집중</span>
                ) : (
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-gray-100 text-gray-500">마감</span>
                )}
                {isSuccess && (
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">성공</span>
                )}
              </div>

              <h3 className="font-semibold text-gray-900 mb-3 line-clamp-1">{item.title}</h3>

              <div className="mb-2">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>{item.current_count}명 / {item.target_count}명</span>
                  <span>{percent}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${isSuccess ? 'bg-blue-500' : 'bg-indigo-500'}`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  ></div>
                </div>
              </div>

              <p className="text-sm text-gray-500">
                마감일: {new Date(item.deadline).toLocaleDateString('ko-KR')}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
    </div>
  );
}
