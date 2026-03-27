import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getGroupBuy, joinGroupBuy } from '../api/groupBuys';

export default function GroupBuyDetail() {
  const { id } = useParams();
  const [groupBuy, setGroupBuy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [message, setMessage] = useState('');

  const fetchData = () => {
    getGroupBuy(id)
      .then(setGroupBuy)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleJoin = async () => {
    setJoining(true);
    setMessage('');
    try {
      const updated = await joinGroupBuy(id);
      setGroupBuy(updated);
      if (updated.current_count >= updated.target_count) {
        setMessage('목표 인원이 달성되었습니다!');
      } else {
        setMessage('참여가 완료되었습니다!');
      }
    } catch (err) {
      setMessage(err.response?.data?.message || '참여에 실패했습니다.');
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!groupBuy) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">공동구매를 찾을 수 없습니다.</p>
        <Link to="/" className="text-indigo-600 hover:underline">목록으로 돌아가기</Link>
      </div>
    );
  }

  const percent = Math.round((groupBuy.current_count / groupBuy.target_count) * 100);
  const isSuccess = groupBuy.current_count >= groupBuy.target_count;
  const deadlineDate = new Date(groupBuy.deadline);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const daysLeft = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        목록으로 돌아가기
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {groupBuy.image_url && (
          <div className="aspect-video bg-gray-100">
            <img
              src={groupBuy.image_url}
              alt={groupBuy.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            {groupBuy.status === 'active' ? (
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">모집중</span>
            ) : (
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-500">마감</span>
            )}
            {isSuccess && (
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">성공</span>
            )}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">{groupBuy.title}</h2>

          <p className="text-gray-700 mb-6 whitespace-pre-wrap">{groupBuy.description}</p>

          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>참여 현황: {groupBuy.current_count}명 / {groupBuy.target_count}명</span>
              <span>{percent}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${isSuccess ? 'bg-blue-500' : 'bg-indigo-500'}`}
                style={{ width: `${Math.min(percent, 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
            <span>마감일: {deadlineDate.toLocaleDateString('ko-KR')}</span>
            <span className={daysLeft <= 0 ? 'text-red-500 font-semibold' : daysLeft <= 3 ? 'text-orange-500 font-semibold' : ''}>
              {daysLeft > 0 ? `D-${daysLeft}` : '마감됨'}
            </span>
          </div>

          {message && (
            <div className={`mb-4 p-3 rounded-lg text-sm ${
              message.includes('실패') || message.includes('마감') || message.includes('가득')
                ? 'bg-red-50 text-red-700'
                : 'bg-green-50 text-green-700'
            }`}>
              {message}
            </div>
          )}

          <button
            onClick={handleJoin}
            disabled={groupBuy.status !== 'active' || joining}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-colors ${
              groupBuy.status === 'active'
                ? 'bg-indigo-600 hover:bg-indigo-700 cursor-pointer'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {joining ? '참여 처리중...' : groupBuy.status === 'active' ? '참여하기' : '모집 마감'}
          </button>
        </div>
      </div>
    </div>
  );
}
