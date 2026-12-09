class ReverseEachWord 
{
	public static void main(String[] args) 
	{
		String str = "Java is a Programming Language";
		System.out.println(reverseEachWord(str));
	}
	
	public static String reverseEachWord(String str)
	{
		StringBuilder ans = new StringBuilder();
		StringBuilder word = new StringBuilder();
		str = str + " ";
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch != ' ')
			{
				word.append(ch);
			}
			else
			{
				word.reverse();
				ans.append(word);
				ans.append(ch);
				word = new StringBuilder();
			}
		}
		
		return ans.toString();
	}
}
