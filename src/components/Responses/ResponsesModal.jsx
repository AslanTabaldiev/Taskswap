import React from "react";
import { tasksAPI } from "../../services/tasksAPI";
import { Star } from "lucide-react";

class ResponsesModal extends React.Component {
  state = {
    responses: [],
    loading: false,
    error: null,
  };

  componentDidMount() {
    if (this.props.taskId) {
      this.loadResponses();
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.taskId !== this.props.taskId && this.props.taskId) {
      this.loadResponses();
    }
  }

  loadResponses = async () => {
    this.setState({ loading: true, error: null });
    try {
      const responses = await tasksAPI.getResponses(this.props.taskId);
      this.setState({ responses });
    } catch (e) {
      console.error(e);
      this.setState({ error: "Ошибка загрузки откликов" });
    } finally {
      this.setState({ loading: false });
    }
  };

  acceptResponse = async (response) => {
    const { taskId, onAccept, onClose } = this.props;

    try {
      await tasksAPI.acceptResponse(taskId, response.id);

      onAccept?.(taskId, response);
      onClose();
    } catch (e) {
      console.error("Ошибка принятия отклика", e);
    }
  };

  rejectResponse = async (responseId) => {
    const { taskId, onReject } = this.props;

    try {
      await tasksAPI.rejectResponse(taskId, responseId);

      this.setState(prev => ({
        responses: prev.responses.filter(r => r.id !== responseId),
      }));

      onReject?.(taskId, responseId);
    } catch (e) {
      console.error("Ошибка отказа отклика", e);
    }
  };

  render() {
    const { onClose } = this.props;
    const { responses, loading, error } = this.state;

    return (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
          <h3 className="text-xl font-bold mb-4">Откликнувшиеся</h3>

          {loading && <div className="text-gray-500">Загрузка...</div>}
          {error && <div className="text-red-500">{error}</div>}

          {!loading && responses.length === 0 && (
            <div className="text-gray-500">Пока нет откликов</div>
          )}

          <div className="space-y-3">
            {responses.map(r => (
              <div key={r.id} className="border p-3 rounded-lg flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{r.avatar || "👤"}</div>
                    <div>
                      <div className="font-semibold">{r.user_name}</div>
                      <div className="flex items-center gap-1 text-yellow-500 text-sm">
                        <Star className="w-4 h-4 fill-yellow-400" />
                        {r.rating || 0}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">
                    {r.skill_points || 0} SP
                  </span>
                </div>

                <div className="text-sm text-gray-600">{r.message}</div>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => this.acceptResponse(r)}
                    className="flex-1 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    Назначить
                  </button>

                  <button
                    onClick={() => this.rejectResponse(r.id)}
                    className="flex-1 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Отказать
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={onClose}
            className="mt-4 text-gray-500 hover:underline"
          >
            Закрыть
          </button>
        </div>
      </div>
    );
  }
}

export default ResponsesModal;