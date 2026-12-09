import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

// value는 API로 보내는 상태 값이고 label은 화면에 표시할 이름이다. 빈 값은 전체 조회를 뜻한다.
const statuses = [
  { value: '', label: '전체' },
  { value: 'PENDING', label: '처리 대기' },
  { value: 'DONE', label: '완료' },
  { value: 'CANCELLED', label: '취소' },
]

const labels = Object.fromEntries(statuses.map(({ value, label }) => [value, label]))
const won = new Intl.NumberFormat('ko-KR', {
  style: 'currency',
  currency: 'KRW',
})
const loading = { data: null, error: null }

// 목록과 상세가 조회 응답, 오류, 다시 시도 상태를 공통으로 관리한다.
function useOrderRequest(path) {
  const [result, setResult] = useState(loading)
  const [attempt, setAttempt] = useState(0)

  // 재시도 횟수가 바뀌면 같은 URL이라도 effect가 다시 실행된다.
  function retry() {
    setResult(loading)
    setAttempt((previous) => previous + 1)
  }

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch(path, { signal: controller.signal })
        // fetch는 HTTP 404나 502도 응답으로 반환하므로 상태 코드를 확인해 오류로 처리한다.
        if (!response.ok) {
          const message = response.status === 404
            ? '해당 주문을 찾을 수 없습니다.'
            : `주문을 불러오지 못했습니다. (HTTP ${response.status})`
          throw new Error(message)
        }
        const data = await response.json()
        if (!controller.signal.aborted) {
          setResult({ data, error: null })
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          const message = error instanceof TypeError
            ? '서버에 연결할 수 없습니다.'
            : error.message
          setResult({ data: null, error: message })
        }
      }
    }

    load()
    // 필터를 바꾸거나 상세 창을 닫을 때 이전 요청을 취소한다.
    return () => controller.abort()
  }, [path, attempt])

  return { ...result, retry }
}

// 데이터를 기다리는 중에는 진행 상태를, 요청에 실패하면 오류와 재시도 버튼을 표시한다.
function RequestState({ error, retry }) {
  if (!error) {
    return <p className="request-state" role="status">주문 불러오는 중…</p>
  }
  return (
    <div className="request-state">
      <p role="alert">{error}</p>
      <button type="button" className="secondary" onClick={retry}>다시 시도</button>
    </div>
  )
}

// API 상태 값을 한글 이름과 상태별 CSS 클래스로 바꿔 표시한다.
function Status({ value }) {
  return <span className={`status status-${value.toLowerCase()}`}>{labels[value]}</span>
}

// 목록 API 응답을 주문 번호별 행으로 표시한다. 주문 번호 버튼은 선택한 ID를 App에 넘긴다.
function OrderList({ path, openOrder }) {
  const { data: orders, error, retry } = useOrderRequest(path)

  if (!orders) {
    return <RequestState error={error} retry={retry} />
  }
  if (orders.length === 0) {
    return <p className="request-state" role="status">해당 상태의 주문이 없습니다.</p>
  }

  return (
    <>
      <p className="result-count" role="status">주문 {orders.length}건</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="주문 목록">
        <table>
          <thead>
            <tr>
              <th scope="col">주문 번호</th>
              <th scope="col">상품</th>
              <th scope="col">고객</th>
              <th scope="col">주문 일시</th>
              <th scope="col" className="numeric">결제 금액</th>
              <th scope="col">상태</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>
                  <button type="button" className="order-link" onClick={() => openOrder(order.id)}>
                    #{order.id}
                  </button>
                </td>
                <td className="product">{order.productName}</td>
                <td>{order.customerName}</td>
                <td className="order-date">{order.orderedAt.slice(0, 16).replace('T', ' ')}</td>
                <td className="numeric">{won.format(order.totalAmount)}</td>
                <td><Status value={order.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// 선택한 ID로 상세 API를 호출해 수량을 포함한 주문 한 건을 표시한다.
function OrderDetail({ id }) {
  const { data: order, error, retry } = useOrderRequest(`/api/orders/${id}`)
  if (!order) {
    return <RequestState error={error} retry={retry} />
  }

  return (
    <dl className="order-detail">
      <dt>상품</dt><dd>{order.productName}</dd>
      <dt>고객</dt><dd>{order.customerName}</dd>
      <dt>주문 일시</dt><dd>{order.orderedAt.slice(0, 16).replace('T', ' ')}</dd>
      <dt>수량</dt><dd>{order.quantity}개</dd>
      <dt>결제 금액</dt><dd>{won.format(order.totalAmount)}</dd>
      <dt>상태</dt><dd><Status value={order.status} /></dd>
    </dl>
  )
}

// 상태 필터와 선택한 주문 번호를 관리한다. URL을 목록의 key로 써서 필터가 바뀌면 새 요청 상태에서 시작한다.
function App() {
  const [filter, setFilter] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const dialog = useRef(null)
  const path = filter ? `/api/orders?status=${filter}` : '/api/orders'

  // 선택한 주문 번호를 기록하고 상세 대화상자를 연다.
  function openOrder(id) {
    setSelectedId(id)
    dialog.current.showModal()
  }

  return (
    <>
      <header className="app-header">
        <div className="header-inner">
          <span className="brand">Readymi<span>.</span></span>
          <span className="workspace-label">운영 실습</span>
        </div>
      </header>
      <main>
        <h1>주문 조회</h1>
        <section className="order-card" aria-label="주문 조회 결과">
          <div className="filter-bar">
            <fieldset>
              <legend>주문 상태</legend>
              <div className="filter-options">
                {statuses.map(({ value, label }) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name="status"
                      value={value}
                      checked={filter === value}
                      onChange={() => setFilter(value)}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <OrderList key={path} path={path} openOrder={openOrder} />
        </section>
      </main>

      <dialog ref={dialog} aria-labelledby="detail-title" onClose={() => setSelectedId(null)}>
        <div className="dialog-header">
          <h2 id="detail-title">주문 상세 {selectedId !== null && `#${selectedId}`}</h2>
          <form method="dialog">
            <button type="submit" className="secondary" autoFocus>닫기</button>
          </form>
        </div>
        {selectedId !== null && <OrderDetail key={selectedId} id={selectedId} />}
      </dialog>
    </>
  )
}

// index.html의 root 요소에 React 앱을 연결한다.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
