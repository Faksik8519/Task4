using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;

namespace Task4.Services
{
    public class HmacService
    {
        ConcurrentDictionary<Guid, (string computerMove, string key)> hmacs = new ConcurrentDictionary<Guid, (string computerMove, string key)>();

        private static string KeyGeneration()
        {
            byte[] key = RandomNumberGenerator.GetBytes(32);
            return Convert.ToBase64String(key);
        }

        public (string,Guid) StartRound(List<string> moves)
        {
            string computerMove = moves[RandomNumberGenerator.GetInt32(moves.Count)];
            byte[] move = UTF8Encoding.UTF8.GetBytes(computerMove);
            string originalKey = KeyGeneration();
            byte[] key = UTF8Encoding.UTF8.GetBytes(originalKey);
            byte[] hmac = HMACSHA256.HashData(key, move);
            Guid roundId = Guid.NewGuid();
            hmacs.TryAdd(roundId, (computerMove, originalKey));

            return (Convert.ToHexStringLower(hmac),roundId);
        }

        public (string? Key,string? ComputerMove,int Result) FinishRound(Guid roundId,string playerMove,List<string> moves) 
        {
            string key = "",computerMove = "";
            if (hmacs.TryRemove(roundId, out var round) && moves.IndexOf(playerMove) != -1)
            {
                key = round.key;
                computerMove = round.computerMove;
            }
            else
            {
                return (null, null, 0);
            }
            
            return (key,computerMove,new GameRulesService().GetResult(moves.IndexOf(playerMove),moves.IndexOf(computerMove), moves.Count));
        }

    }
}
