namespace Task4.Models
{
    public class StartResponse
    {
        public string Hmac { get; set; } = string.Empty;

        public Guid RoundId { get; set; }
    }
}
