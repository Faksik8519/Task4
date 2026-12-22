namespace Task4.Services
{
    public class GameRulesService
    {
        private bool Beats(int i, int j, int n)
        {

            int count = i;
            for (int step = 0; step < (n-1)/2; step++)
            {
                count++;
                if(j == count % n)
                {
                    return true;
                }
            }

            return false;
        }

        public int GetResult(int playerIdMoves, int computerIdMoves, int n) 
        {
            if (playerIdMoves == computerIdMoves) return 0;

            if (Beats(playerIdMoves, computerIdMoves, n)) return 1;

            return -1;
        }

    }
}
