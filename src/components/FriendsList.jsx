const friends = [
  { id: 1, name: "Emily", image: "https://i.pravatar.cc/150?img=32" },
  { id: 2, name: "Liam", image: "https://i.pravatar.cc/150?img=12" },
  { id: 3, name: "Sophia", image: "https://i.pravatar.cc/150?img=45" },
  { id: 4, name: "Noah", image: "https://i.pravatar.cc/150?img=24" },
];

export default function FriendsList() {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-3">Friends</h3>
      <div className="grid grid-cols-2 gap-4">
        {friends.map((f) => (
          <div key={f.id} className="flex flex-col items-center">
            <img
              src={f.image}
              alt={f.name}
              className="w-12 h-12 rounded-full border"
            />
            <p className="text-sm mt-1 text-gray-700">{f.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
