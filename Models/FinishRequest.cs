namespace Task4.Models
{
    public class FinishRequest
    {
        public Guid RoundId { get; set; }
        public string PlayerMove { get; set; } = string.Empty;

        public List<string> Moves {  get; set; } = new List<string>();
    }
}
